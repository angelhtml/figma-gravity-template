
type GuideButtonType = {
    title: string;
    callback: () => void;
}

export default function GuideButton({title, callback} : GuideButtonType){
    return(
        <button onClick={callback} className="bg-gradient-to-b from-n-purple to-n-yellow px-[30px] py-[10px] text-[19px] font-medium rounded-[2px]">{title}</button>
    )
}