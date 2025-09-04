import './style.css'
import Lixo from '../../assets/delete.png'
function Home() {

  const users = [
    {
      id: '287301sad',
      name: 'João',
      age: 20,
      email: 'joao@email.com',
    },
    {
      id: '937298sdsf',
      name: 'Rodolfo',
      age: 50,
      email: 'rod@email.com',
    },
    {
      id: '438976ncodi',
      name: 'Pedro',
      age: 25,
      email: 'pedro@email.com',
    },
  ]

  return (
    <div className='container'>
      <form>
        <h1>Cadastro de Usuário</h1>
        <input name='nome' type='text' />
        <input name='idade' type='number' />
        <input name='email' type='email' />
        <button type='button'>Cadastrar</button>
      </form>
      {users.map(user => (
        <div key={user.id}>
          <div>
            <p>Nome: {user.name} </p>
            <p>Idade: {user.age}</p>
            <p>Email: {user.email}</p>
            <p></p>
          </div>
          <button>
            <img src={Lixo} />
          </button>
        </div>
      ))}

    </div>
  )
}

export default Home
