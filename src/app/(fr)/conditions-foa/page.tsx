import ConditionsFoa from "@/components/ConditionsFoa";
import { FOA } from "@/content/foa";
import { alternatesPour } from "@/lib/alternates";

export const metadata = {
  alternates: alternatesPour("/conditions-foa"),
  title: FOA.fr.titre,
  description: FOA.fr.intro,
};

export default function Page() {
  return <ConditionsFoa lang="fr" />;
}
