import { PhotoSpace } from "@/components/ui";
import type { PersonCardProps } from "@/types";

export function PersonCard({ member }: PersonCardProps) {
  return (
    <li className="flex flex-col rounded-panel bg-ink px-4 pt-4 pb-6 text-white">
      <PhotoSpace src={member.photo} alt="" className="rounded-photo bg-photo-space" />
      <h3 className="mx-2 mt-5 font-wide text-name font-bold">{member.name}</h3>
      <p className="mx-2 mt-0.5 text-lilac-pale">{member.role}</p>
      <p className="mx-2 mt-3.5">{member.bio}</p>
    </li>
  );
}
