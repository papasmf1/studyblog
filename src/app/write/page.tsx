'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { redirect } from 'next/navigation'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function WritePage() {
  const { user, loading } = useAuth()
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: '안녕하세요! 오늘은 어떤 학습 경험을 정리해보고 싶으신가요? 새로 배운 기술, 해결한 문제, 또는 겪은 어려움에 대해 이야기해보세요. 저가 체계적으로 정리할 수 있도록 도와드릴게요.',
      timestamp: new Date()
    }
  ])
  const [currentMessage, setCurrentMessage] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedDraft, setGeneratedDraft] = useState('')
  const [showEditor, setShowEditor] = useState(false)

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  if (!user) {
    redirect('/login')
  }

  const sendMessage = async () => {
    if (!currentMessage.trim()) return

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: currentMessage,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, newMessage])
    setCurrentMessage('')

    // AI 응답 시뮬레이션 (실제로는 OpenAI API 호출)
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `"${currentMessage}"에 대해 더 자세히 알려주세요. 예를 들어:\n\n1. 어떤 상황에서 이 경험을 했나요?\n2. 가장 어려웠던 부분은 무엇이었나요?\n3. 어떻게 해결하셨나요?\n4. 이 경험에서 배운 점은 무엇인가요?\n\n이런 세부사항들을 통해 더 풍부한 글을 만들어보겠습니다.`,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiResponse])
    }, 1000)
  }

  const generateDraft = async () => {
    setIsGenerating(true)
    
    // 실제로는 대화 내용을 기반으로 AI가 글 초안을 생성
    setTimeout(() => {
      const draft = `# ${messages.find(m => m.role === 'user')?.content || '학습 경험 정리'}

## 배경
최근 ${messages.find(m => m.role === 'user')?.content}에 대한 경험을 하게 되었다.

## 과정
...

## 어려움과 해결
...

## 배운 점
...

## 마무리
...`
      
      setGeneratedDraft(draft)
      setShowEditor(true)
      setIsGenerating(false)
    }, 2000)
  }

  const saveDraft = () => {
    // Supabase에 초안 저장
    alert('초안이 저장되었습니다!')
  }

  const publishPost = () => {
    // Supabase에 글 발행
    alert('글이 발행되었습니다!')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {!showEditor ? (
          <div className="grid lg:grid-cols-2 gap-8">
            {/* 채팅 영역 */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">AI와 함께 글 작성하기</h1>
                {messages.length > 2 && (
                  <Button onClick={generateDraft} disabled={isGenerating}>
                    {isGenerating ? '초안 생성 중...' : '글 초안 생성하기'}
                  </Button>
                )}
              </div>
              
              <div className="border rounded-lg p-4 h-96 overflow-y-auto space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      <span className="text-xs opacity-70">
                        {message.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  placeholder="학습 경험에 대해 이야기해보세요..."
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                />
                <Button onClick={sendMessage}>전송</Button>
              </div>
            </div>

            {/* 미리보기 영역 */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">글 작성 가이드</h2>
              <div className="border rounded-lg p-4 space-y-4">
                <div className="p-3 bg-blue-50 rounded">
                  <h3 className="font-medium mb-2">💡 팁</h3>
                  <p className="text-sm">
                    구체적인 상황과 감정을 포함해서 이야기하면 더 생생한 글이 됩니다.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-medium">좋은 질문 예시:</h3>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• "React 프로젝트에서 상태 관리 문제를 겪었어요"</li>
                    <li>• "알고리즘 문제를 해결하는데 3일이 걸렸어요"</li>
                    <li>• "새로운 프레임워크를 배우면서 느낀 점이 있어요"</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* 에디터 영역 */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">글 편집하기</h1>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setShowEditor(false)}>
                  채팅으로 돌아가기
                </Button>
                <Button variant="outline" onClick={saveDraft}>
                  임시저장
                </Button>
                <Button onClick={publishPost}>
                  발행하기
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium mb-2">마크다운 편집</h3>
                <textarea
                  value={generatedDraft}
                  onChange={(e) => setGeneratedDraft(e.target.value)}
                  className="w-full h-96 p-4 border rounded-lg font-mono text-sm resize-none"
                  placeholder="여기에 글을 작성하세요..."
                />
              </div>
              
              <div>
                <h3 className="font-medium mb-2">미리보기</h3>
                <div className="h-96 p-4 border rounded-lg overflow-y-auto prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap">{generatedDraft}</pre>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}