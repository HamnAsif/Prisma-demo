"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData){
    await prisma.post.create({
            data:{
                title: formData.get("title") as string,
                content: formData.get("content") as string,


            }
        }
    );
    revalidatePath("/posts");
}

export async function editPost(formData: FormData){
    const id = formData.get("id") as string;
    await prisma.post.update({
        where: {id},
            data:{
                title: formData.get("title") as string,
                content: formData.get("content") as string,
            }
        }
    );
    revalidatePath("/posts/`{id}`")
}

export async function deletePost(formData: FormData) {
  const id = formData.get("id") as string;

  await prisma.post.delete({
    where: { id },
  });

  revalidatePath("/posts");

}