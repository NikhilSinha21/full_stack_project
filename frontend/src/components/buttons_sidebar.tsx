
export default function ButtonSidebar(props :{text:string}){
    return(<div className="p-2 ">
        <button className="text-white hover:bg-gray-600 p-2 min-w-full rounded-2xl text-md">
                 {props.text}
                </button>
                </div>
    );
}