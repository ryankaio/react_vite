function HabtCard({ nome, descricao='', meta, ativo = true, diasFeitos = 0, onRemover }) {

    const metaAtingida = diasFeitos>=meta
    const mensagemMeta = metaAtingida ? 'meta da semana atiginda' : `${diasFeitos} de ${meta} concluidos`

    return (
        <div className="habit-card">
            <h3>{nome}</h3>
            {descricao && <p>{descricao}</p>}
            <p>{mensagemMeta}</p>
            {/*Ternario dois reesutados possiveis*/}
            <span>{ativo ? 'Ativo' : 'Pausado'}</span>

            {/*&&: um resultado ou nada*/}
            {metaAtingida && <p>Parabéns você manteve a sequência essa semana!</p>}

            {/*onRemover: so aparece se o pai passar o prop*/}
            {onRemover && (<button type="button" onClick={onRemover}>Remover</button>)}
        </div>
    )

}

export default HabtCard