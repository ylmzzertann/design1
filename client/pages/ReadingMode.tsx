import { Layout } from "@/components/Layout";
import { FeaturePlaceholder } from "@/components/FeaturePlaceholder";

export default function ReadingMode() {
  return (
    <Layout>
      <FeaturePlaceholder
        emoji="📖"
        title="Aktif Okuma Stüdyosu"
        description="Sesli notlar, görsel kanıtlar ve metin notları ile okuma deneyimi"
        icon="🎙️"
      />
    </Layout>
  );
}
