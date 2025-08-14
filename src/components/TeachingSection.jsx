import {ways} from "../data.js";
import List from "./List.jsx";

export default function TeachingSection() {
    return (
        <section>
            <h1>Наш подход к обучению:</h1>
            <ul>
                {ways.map(way => <List key={way.title} {...way} />)}
            </ul>
        </section>
    )
}