import { Layout } from "@/components/Layout";
import { FeaturePlaceholder } from "@/components/FeaturePlaceholder";

export default function Classroom() {
  return (
    <Layout>
      <FeaturePlaceholder
        emoji="🎓"
        title="Sınıf ve Eğitim Modülü"
        description="Öğretmen ve öğrenci rolleri, sınıf yönetimi ve ödev takibi"
        icon="👨‍🎓"
      />
    </Layout>
  );
}
