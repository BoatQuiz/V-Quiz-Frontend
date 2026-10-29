import { CategorySelection } from "./quiz";

export type SaveUserProps = {
    onClick: () => void;
    className?: string;
}

export type SaveUserProfileDto = {
    audience: string;
    categories: string[];
    selection: CategorySelection[];
}