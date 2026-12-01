export default function Button({
    children,
    className = "",
    ...props
}) {
    return (
        <button
            {...props}
            className={`
        w-full
        bg-[#0d3b82]
        text-white
        py-3
        rounded-md
        font-bold
        tracking-wide
        transition-all
        duration-300
        hover:bg-[#0a2f68]
        active:scale-95
        disabled:opacity-50
        disabled:cursor-not-allowed
        disabled:active:scale-100
        ${className}
      `}
        >
            {children}
        </button>
    );
}