async function loadPosts() {
  const result = await fetch("https://jsonplaceholder.typicode.com/posts");
  const datos = await result.json();
  return datos;
}

export default async function PostsPage() {
  const posts = await loadPosts();
  return (
    <div className="bg-amber-300 p-2 m-3">
      {posts.map((item) => (
        <ul>
          <li>{item.title}</li>;
        </ul>
      ))}
    </div>
  );
}
