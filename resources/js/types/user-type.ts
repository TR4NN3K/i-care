export type UserProps = {
    users: {
        data: User[];
    };
};

export type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
};
