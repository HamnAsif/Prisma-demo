import prisma from "@/lib/db";
import { deletePost } from "@/actions/actions"; 
import { editPost } from "@/actions/actions"; 


type Props = {
  params: {
    id: string;
  };
};

export default async function PostPage({ params }: Props) {
  const { id } = params;

  const post = await prisma.post.findUnique({
    where: { id },
  });

  if (!post) {
    return <h1>Post not found</h1>;
  }

  return (
    <div>
      <div className="flex flex-row justify-between">
        <div className="flex flex-col justify-between">
          <h1 className="font-bold">{post.title}</h1>
          <p>{post.content}</p>
          
        </div>
        

        <div className="flex flex-col justify-end">
          <form action={deletePost}>
            <input type="hidden" name="id" value={post.id} />
            <button type="submit" className="bg-red-500 text-white p-2 rounded">
              Delete Post
            </button>
          </form>
        </div>

      </div>
      <div className= "flex flex-col justify-between w-50">
          <form action={editPost}>
            <input type="hidden" name="id" value={post.id} />
            <input 
                  type="text"
                  name ="title"
                  placeholder="Title"
                  defaultValue={post.title}
                  className ="px-2 py-1 rounded-sm"
              />
              <textarea
                  name ="content"
                  rows={5}
                  placeholder="Content"
                  defaultValue={post.content}
                  className ="px-2 py-1 rounded-sm"
              />
            <button type="submit" className="bg-red-500 text-white p-2 rounded">
              Edit Post
            </button>
          </form>
        </div>
      </div>
  );
}
