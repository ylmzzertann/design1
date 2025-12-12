import { ReactNode } from "react";

interface FeaturePlaceholderProps {
  icon: ReactNode;
  title: string;
  description: string;
  emoji?: string;
}

export function FeaturePlaceholder({
  icon,
  title,
  description,
  emoji = "✨",
}: FeaturePlaceholderProps) {
  return (
    <div className="container max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
          {emoji} {title}
        </h1>
        <p className="text-muted-foreground text-lg">{description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col items-center justify-center h-96 border-2 border-dashed border-border rounded-lg bg-accent/5">
          <div className="w-24 h-24 text-6xl flex items-center justify-center mb-4">
            {icon}
          </div>
          <p className="text-muted-foreground text-center">Bu özellik yakında geliyor</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Bu Sayfa Hakkında</h2>
          <p className="text-muted-foreground mb-6">
            BookMedia'nın tüm özelliklerini kullanmaya başlamak için özelliğin açıklamasını okuyun ve devam edin.
          </p>
          <div className="space-y-3">
            <p className="text-sm">
              <strong>🚀 Devam etmek ister misiniz?</strong>
            </p>
            <p className="text-sm text-muted-foreground">
              Sohbeti kullanarak bu sayfanın tamamlanmasını isteyin ve kodunuzu özelleştirin.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg">
        <h3 className="text-xl font-semibold mb-3">💡 Fikirler</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Prompt'unuza daha fazla detay ekleyin</li>
          <li>• Tasarım veya işlevsellik hakkında spesifik istekler yapın</li>
          <li>• Uygulamanızı nasıl kullanmak istediğinizi açıklayın</li>
        </ul>
      </div>
    </div>
  );
}
