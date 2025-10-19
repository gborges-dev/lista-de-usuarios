export interface IUsuario {
    email: string,
    id: number,
    name: string,
    phone: string,
    username: string,
    website: string,
    address: IEndereco,
    company: ICompany
}

export interface IEndereco {
    city: string,
    street: string,
    suite: string,
    zipcode: string
}

export interface ICompany {
    bs: string,
    catchPhrase: string,
    name: string
}