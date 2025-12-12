import { Layout } from "@/components/Layout";
import { AddBookDialog } from "@/components/AddBookDialog";
import { BookOpen, Plus } from "lucide-react";
import { useState } from "react";

export default function Library() {
  const [isAddBookOpen, setIsAddBookOpen] = useState(false);

  return (
    <Layout>
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">📖 Kütüphanem</h1>
          <p className="text-muted-foreground">Kitaplarınızı organize edin ve takip edin</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {["Şu an okuyorum", "Okuyacaklarım", "Bitenler"].map((shelf) => (
            <div key={shelf} className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-4">{shelf}</h2>
              <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-border rounded-lg">
                <BookOpen className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground text-center">Henüz kitap yok</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setIsAddBookOpen(true)}
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Kitap Ekle
        </button>

        <div className="mt-12 p-8 bg-accent/10 border border-accent/20 rounded-lg">
          <h3 className="font-semibold mb-2">Coming Soon</h3>
          <p className="text-muted-foreground">
            Kütüphane yönetimi, Google Books API entegrasyonu ve daha fazlası geliyor...
          </p>
        </div>
      </div>
      <AddBookDialog isOpen={isAddBookOpen} onOpenChange={setIsAddBookOpen} />
    </Layout>
  );
}
