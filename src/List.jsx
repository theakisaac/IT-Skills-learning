export const List = (props) => {

    const category = props.category;
    const itemList = props.items;


    const ListItems = itemList.map(item => (
        <li key={item.id}>{item.name} - <b>{item.numbers}</b></li>
    ));


    return (
<>

<h3>{category}</h3>
<ol>{ListItems}</ol>

</>
        
    );
}