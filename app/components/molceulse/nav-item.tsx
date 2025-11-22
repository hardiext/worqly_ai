
const navitem = [
    {id: 1, labe: "Explore"},
    {id: 2, labe: "Pricing"},
    {id: 3, labe: "FAQ"},
    {id: 4, labe: "Blog"},
]
const NavItem = () => {
    return (
        <ul className="lg:flex hidden items-center gap-12 ">
            {navitem.map((item)=> (
                <li key={item.id}>
                    <a href="" className="text-sm dark:text-neutral-300">{item.labe}</a>
                </li>
            ))}
        </ul>

    )
}
export default NavItem;