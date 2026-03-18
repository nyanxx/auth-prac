import {
    Suspense,
    // lazy
} from "react";
import { ErrorIcon, FixIcon, SuccessIcon, WarningIcon } from "./icons";

type AlertIconProps = {
    type: "error" | "warning" | "fix" | "success";
};

export default function AlertIcon({ type }: AlertIconProps) {
    let IconComponent;

    switch (type) {
        case "error":
            // IconComponent = lazy(() => import("./icons/ErrorIcon"));
            // break;
            return <ErrorIcon />
        case "success":
            // IconComponent = lazy(() => import("./icons/SuccessIcon"));
            // break;
            return <SuccessIcon />
        case "warning":
            // IconComponent = lazy(() => import("./icons/WarningIcon"));
            // break;
            return <WarningIcon />
        case "fix":
            // IconComponent = lazy(() => import("./icons/FixIcon"));
            // break;
            return <FixIcon />
        default:
            return null;
    }

    return (
        <Suspense fallback={null}>
            <IconComponent />
        </Suspense>
    );
}
