import { Children } from "react";

function SecaoHabitos({titulo, Children}) {
    return(
        <section>
            <h2>{titulo}</h2>
            <div className="lista-habitos">
                {Children}
            </div>
        </section>
    )
}

export default SecaoHabitos