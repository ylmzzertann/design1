import { Layout } from "@/components/Layout";
import { FeaturePlaceholder } from "@/components/FeaturePlaceholder";

export default function Recommendations() {
  return (
    <Layout>
      <FeaturePlaceholder
        emoji="🤖"
        title="AI Öneri Motoru"
        description="Akıllı kitap önerileri okuma alışkanlığınıza ve puanlarınıza göre"
        icon="🧠"
      />
    </Layout>
  );
}
