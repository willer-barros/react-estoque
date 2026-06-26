import React,{ useState, useEffect} from "react"

const URL = "http://localhost:3001" 

function ListaProdutos(){
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState(null)

  useEffect(() =>{
    const buscarProdutos = async () =>{
      try{
        const response = await fetch(`${URL}/produtos`);

        if(!response.ok){
          throw new Error(`Erro HTTP: ${response.status}`)
        }

        const dados = await response.json();
        setProdutos(dados);
      } catch(err){
        setErro(err.message)
      } finally{
        setLoading(false)
      }
    };
    buscarProdutos();
  }, [])

  if(loading) return <p>Carregando produtos...</p>
  if(erro) return <p>Erro ao carregar: {erro}</p>

  return(
    <ul>
      {produtos.map((produto) =>{
        <li key={produto.id}>
          {produto.nome} - R$ {produto.preco}
        </li>
      })}
    </ul>
  )
}

export default ListaProdutos;