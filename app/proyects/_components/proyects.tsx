export default function Proyects({name, link, description, img, github, tags}: {name:string, link:string, github:string, description:string, img:string, tags: string[]}){
    function getTagColor(tag: string): string {
        let hash = 0;
        for (let i = 0; i < tag.length; i++) {
            hash = tag.charCodeAt(i) + ((hash << 5) - hash);
        }
        const hue = Math.abs(hash) % 360;
        return `hsl(${hue}, 70%, 50%)`;
    }

    return (
        <div className="flex rounded flex-col xl:flex-row justify-center align-center px-4 border-b-2 pb-4 pb-2 border-zinc-700 min-w-[100%]">
            <div className="flex xl:bm-0 w-[100%] sm:w-[75%] xl:w-[40%] h-full self-center self-align justify-center align-center m-3">
                <a href={link} target="_blank" className=" self-center rounded-md w-full h-full xl:h-fit">
                    <img className=" self-center rounded-md w-full h-full xl:h-fit" src={img} alt="" />
                </a>
            </div>
            <div className="w-full flex flex-col sm:mt-2 justify-evenly">
                <div className="flex flex-row justify-between align-center mr-6 mb-2">
                    <a href={link} target="_blank"><div className="text-2xl">{name}</div></a>
                    <a className="flex" target="_blank" href={github}><img src="github.svg" className="w-8" alt="github icon" /></a>
                </div>
                <div className="ml-1">{description}</div>
                <div className="flex flex-row align-center mt-2 flex-wrap max-w-[100%]">
                    {
                        tags.map(x => <div className="px-2 border my-1 rounded mr-2" style={{ color: getTagColor(x), borderColor: getTagColor(x) }} key={x}>{x}</div>)
                    }
                </div>
            </div>
        </div>
    )
}