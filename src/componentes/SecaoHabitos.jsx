import { Children } from "react";

function SecaoHabitos({nome, Children}) {
    return(
        <section>
            <h2>{nome}</h2>
            <div className="lista-habitos">
                {Children}
            </div>
        </section>
    )
}

export default SecaoHabitos