import {MortgagePage} from "../pages/MortgagePage";
import style from "./App.module.css";

export function App() {
    return (
        <div className={style.layout}>
            <div className={style.middle}>
                <MortgagePage/>
            </div>
        </div>
    )
}