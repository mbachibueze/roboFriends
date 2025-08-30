
import Card from "../card"

export const robots = [
  {
    id: 123,
    name: 'Leanne Graham',
    username: 'Bret',
    email: 'Sincere@april.biz'
  },
  {
    id: 2,
    name: 'Ervin Howell',
    username: 'Antonette',
    email: 'Shana@melisa.tv'
  },
  { 
    id: 3, 
    name: 'Clementine Bauch', 
    username: 'Samantha', 
    email: 'nathanail@gmail.net' 
  },
  {
    id: 4,
    name: 'Patricia Lebsack',
    username: 'Karianne',
    email: ' Juliana.Oconner@Kory.org'
  },
  { 
    id: 5, 
    name: 'Chelsey Dietrich', 
    username: 'Kamren', email: ' cheslsy.@demarco.info' },
  { 
    id: 6, 
    name: 'Mrs. Dennis Schulist', 
    username: 'Leopoldo_Corkery', 
    email: ' hels.@rosamond.me' },
  { 
    id: 7, 
    name: 'Kurtis Weissnat', 
    username: 'Elwyn.Skiles', 
    email: ' kurt.wess.@jasper.info' },
  { 
    id: 8, 
    name: 'Nicholas Runolfsdottir V', 
    username: 'Maxime_Nienow', 
    email: 'olas.@rosamond.me' },
  { 
    id: 9, 
    name: 'Glenna Reichert', 
    username: 'Delphine', 
    email: 'lennie.@conrad.com' },
  { 
    id: 10, 
    name: 'Clementina DuBuque', 
    username: 'Moriarty', 
    email: ' reuben.@demarco.info' },
  { 
    id: 11, 
    name: 'John Doe', 
    username: 'johnd', 
    email: ' john.for@doe.net' 
  }
]

export const Cardlist = ({robots}) => {
  return (
     <div className='robots'>
      {robots.map((robo, index) => (
        <Card 
          key={index} 
          id={robo.id} 
          name={robo.name} 
          email={robo.email} 
          phone={robo.phone}
        />
      ))}
    </div>
  )
}