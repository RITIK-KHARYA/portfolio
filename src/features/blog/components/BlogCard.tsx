import { BlogPost } from "@/shared/types/common.types";
import { MoveUpRight } from "lucide-react";

export function BlogCard({ title, createdAt }: BlogPost) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 justify-between">
        <span>{title}</span>
        <MoveUpRight size={16} />
      </div>
    </div>
  );
}
