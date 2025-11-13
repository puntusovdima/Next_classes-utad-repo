// async function loadPost(id) {
//   const result = await fetch(
//     `https://jsonplaceholder.typicode.com/posts/${id}`
//   );
//   const data = await result.json();
//   return data;
// }

// export default async function PostPage({ params }) {
//   const post = await loadPost(params.id);

//   return (
//     <div className="bg-cyan-300 p-4 m-3 rounded-lg shadow-md">
//       <h1 className="text-2xl font-bold text-gray-800 mb-2">{post.title}</h1>
//       <p className="text-gray-700">{post.body}</p>
//       <p className="text-sm text-gray-500 mt-4">Post ID: {post.id}</p>
//     </div>
//   );
// }

async function loadPokemon(name) {
    const result = fetch("https://pokeapi.co/api/v2/");
    const datos = result.json();
    return datos;
}

export default async function PokemonDetailPage({params}) {
    const {id} = await params;

    return(
        <>
        <div></div>
        </>
    )
}

// export default async function PostDetailPage({params}) {
//     const {id} = await params;
//     return (
//         <>
//         <div>{"buenos dias:" + id}</div>
//         </>
//     );

// }