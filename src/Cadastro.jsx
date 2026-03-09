export default function Cadastro() {
    return (
        <div>
            <h1>Faça seu cadastro na BookPlus</h1>
            <div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput" className="form-label">Nome</label>
                    <input type="text" className="form-control" id="formGroupExampleInput"
                           placeholder="Nome completo"/>
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput2" className="form-label">Email</label>
                    <input type="text" className="form-control" id="formGroupExampleInput2"
                           placeholder="Seu email"/>
                </div>
                <div className="mb-3">
                    <label htmlFor="formGroupExampleInput2" className="form-label">Senha</label>
                    <input type="text" className="form-control" id="formGroupExampleInput2"
                           placeholder="Crie uma senha"/>
                </div>
                <button type="submit" className="btn btn-primary">Cadastrar</button>
            </div>
        </div>
    )
}