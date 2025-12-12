import { Layout } from "@/components/Layout";
import { FeaturePlaceholder } from "@/components/FeaturePlaceholder";

export default function Social() {
  return (
    <Layout>
      <FeaturePlaceholder
        emoji="💬"
        title="Sosyal Etkileşim"
        description="Tartışma alanları, profil paylaşımı ve topluluk katılımı"
        icon="👥"
      />
    </Layout>
  );
}
