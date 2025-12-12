import { Layout } from "@/components/Layout";
import { FeaturePlaceholder } from "@/components/FeaturePlaceholder";

export default function Auth() {
  return (
    <Layout hideNav={true}>
      <FeaturePlaceholder
        emoji="🔐"
        title="Kimlik ve Güvenlik"
        description="Kayıt, giriş, e-mail doğrulama ve şifre yönetimi"
        icon="🔑"
      />
    </Layout>
  );
}
