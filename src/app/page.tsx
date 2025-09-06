import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">
          AI와 함께하는 <span className="text-primary">스마트한 학습</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          LLM과 채팅하며 자신의 학습 경험을 체계적으로 정리하고,
          <br />
          다른 학습자들과 지식을 공유하세요.
        </p>
        
        <div className="flex gap-4 justify-center mb-16">
          <Link href="/write">
            <Button size="lg">
              글쓰기 시작하기
            </Button>
          </Link>
          <Link href="/posts">
            <Button variant="outline" size="lg">
              글 둘러보기
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="p-6 rounded-lg border">
            <div className="text-3xl mb-4">🤖</div>
            <h3 className="text-lg font-semibold mb-2">AI 채팅 도우미</h3>
            <p className="text-muted-foreground">
              학습 경험을 AI와 대화하며 체계적으로 구조화하세요
            </p>
          </div>
          
          <div className="p-6 rounded-lg border">
            <div className="text-3xl mb-4">✍️</div>
            <h3 className="text-lg font-semibold mb-2">스마트 에디터</h3>
            <p className="text-muted-foreground">
              AI가 생성한 초안을 마크다운 에디터로 자유롭게 편집하세요
            </p>
          </div>
          
          <div className="p-6 rounded-lg border">
            <div className="text-3xl mb-4">👥</div>
            <h3 className="text-lg font-semibold mb-2">학습 커뮤니티</h3>
            <p className="text-muted-foreground">
              다른 학습자들과 경험을 공유하고 함께 성장하세요
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
