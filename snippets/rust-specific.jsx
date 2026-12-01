export const RustSpecific = ({ children }) => {
    const [code, setCode] = useState(() => {
        if (typeof window === "undefined") {
            return "Laravel Rust";
        }
        return localStorage.getItem("code")?.replace(/"/g, "") || "Laravel Rust";
    });

    useEffect(() => {
        const handler = (event) => {
            if (event.detail?.key === "code") {
                setCode(event.detail.value?.replace(/"/g, ""));
            }
        };

        window.addEventListener("localStorageUpdate", handler);
        return () => window.removeEventListener("localStorageUpdate", handler);
    }, []);

    if (code !== "Laravel Rust") {
        return null;
    }

    return children;
};
