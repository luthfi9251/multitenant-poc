const decodePageSlug = (pageSlug: string) => {
    const decodedPageSlug = decodeURIComponent(pageSlug);
    const splittedPageSlug = decodedPageSlug.split("?");
    const extractedPathname = splittedPageSlug[0];
    return {
        pathname: extractedPathname,
        searchParams: splittedPageSlug[1],
    };
};

export default async function ClientWebIndexPage({
    params,
    searchParams,
}: {
    params: Promise<{ "full-domain": string }>;
    searchParams: Promise<{ pageSlug: string }>;
}) {
    const { "full-domain": fullDomain } = await params;
    const { pageSlug } = await searchParams;

    const { pathname, searchParams: decodedSearchParams } =
        decodePageSlug(pageSlug);

    return (
        <div>
            <h1>Client Web Index Page</h1>
            <p>Full Domain: {fullDomain}</p>
            <p>Pathname: {pathname}</p>
            <p>Search Params: {decodedSearchParams}</p>
        </div>
    );
}
