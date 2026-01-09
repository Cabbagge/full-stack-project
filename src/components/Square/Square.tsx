import { useState } from "react";
import "./Square.css"

type SquareProps = {
    value?: string | null;
    onSquareClick?: () => void;
}

export default function Square({value = null, onSquareClick}: SquareProps) {
    // const [value, setValue] = useState<string | null>(null);
    // function handleClick() {
    //     // setValue("X");
    // }

    return <button className="square" onClick={onSquareClick}>{value}</button>
}

