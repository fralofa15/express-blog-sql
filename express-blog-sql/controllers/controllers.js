import connection from "../data/db.js";

async function index(request, response) {
    const sql = "SELECT * FROM posts";

    const [posts] = await connection.query(sql);

    response.status(200).json(posts);
}

async function show(request, response) {
    const { id } = request.params;

    const postSql = "SELECT * FROM posts WHERE id = ?";

    const [postResults] = await connection.query(postSql, [id]);

    if (postResults.length === 0) {
        return response.status(404).json({
            error: "Post non trovato"
        });
    }

    const post = postResults[0];

    const tagsSql = `
        SELECT tags.*
        FROM tags
        INNER JOIN post_tag
        ON tags.id = post_tag.tag_id
        WHERE post_tag.post_id = ?
    `;

    const [tags] = await connection.query(tagsSql, [id]);

    post.tags = tags;

    response.status(200).json(post);
}

async function destroy(request, response) {
    const { id } = request.params;

    const sql = "DELETE FROM posts WHERE id = ?";

    const [result] = await connection.query(sql, [id]);

    if (result.affectedRows === 0) {
        return response.status(404).json({
            error: "Post non trovato"
        });
    }

    response.sendStatus(204);
}

function store(request, response) {
    response.status(501).json({
        error: "Creazione post non ancora implementata con database"
    });
}

function update(request, response) {
    response.status(501).json({
        error: "Modifica post non ancora implementata con database"
    });
}

export { index, show, destroy, store, update };