import { Layout } from "@/components/Layout";
import { FeaturePlaceholder } from "@/components/FeaturePlaceholder";

export default function Onboarding() {
  return (
    <Layout>
      <FeaturePlaceholder
        emoji="🎯"
        title="Profil Sihirbazı"
        description="Okuma hedefleri, favori türler ve günlük hedef ayarlayın"
        icon="🧙"
      />
    </Layout>
  );
}
