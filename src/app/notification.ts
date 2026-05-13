export interface Notification {
    name: string;
    guests: number;
    response: string;
    email?: string; // <- required
}