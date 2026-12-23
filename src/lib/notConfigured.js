// Without Firebase Admin credentials no sign-in can be checked. Say so, rather
// than telling a signed-in parent that they are unauthorised or signed out.
export function notConfigured(route) {
    console.error(`${route}: Firebase Admin credentials are not set.`);
    return Response.json(
        { error: "We can't do that right now because our server isn't set up correctly. Please try again later." },
        { status: 503 },
    );
}
