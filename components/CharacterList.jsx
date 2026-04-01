
export default function CharacterList({ personajes,serPersonajes }) {

    return (
        <div>
            <h1 className="text-center font-bold">Personajes de Rick & Morty</h1>
            <div className="">
                {personajes.map((id) => (
                    <div key={id.name} className="hover:bg-gray-50 transition">
                        <div className="px-6 py-4 flex justify-center">
                        <div className="px-6 py-4 font-medium text-slate-700">{id.name}</div>
                        <div className="px-6 py-4 text-slate-600">{id.status}</div>
                          
                        </div>
                  
                    </div>
                ))}
            </div>


        </div >
    )
}