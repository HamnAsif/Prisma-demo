import prisma from "@/lib/db";
import Link from "next/link";
import {createPost} from "@/actions/actions";

export default async function Posts()
{
    const posts = await prisma.post.findMany();
    return (
    <div>
        <h1>Posts</h1>
        <ul>
            {
                posts.map((post)=>
                (
                    <li key ={post.id} >
                        <Link href = {`/posts/${post.id}`}>{post.title}</Link>
                    </li>
                ))
            }
        </ul>
        <form action ={createPost} className ="flex flex-col gap-4 justify-between w-50">
            <input 
                type="text"
                name ="title"
                placeholder="Title"
                className ="px-2 py-1 rounded-sm"
            />
            <textarea
                name ="content"
                rows={5}
                placeholder="Content"
                className ="px-2 py-1 rounded-sm"
            />
            <button
                type="submit"
                className="bg-blue-500 py-2 text-white rounded-sm ">
            Create Post       
            </button>
        </form>
    </div>);
}