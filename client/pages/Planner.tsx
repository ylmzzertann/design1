import { Layout } from "@/components/Layout";
import { FeaturePlaceholder } from "@/components/FeaturePlaceholder";

export default function Planner() {
  return (
    <Layout>
      <FeaturePlaceholder
        emoji="📅"
        title="Planlama ve Takip"
        description="Günlük hedefler, ilerleme takibi ve seri analizi"
        icon="📊"
      />
    </Layout>
  );
}
