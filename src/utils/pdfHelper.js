import htmlPdf from 'html-pdf-node';
import fs from 'fs';

export async function gerarPdfAluno(aluno) {
    let fotoHtml = '-';

    if (aluno.foto) {
        const base64 = fs.readFileSync(aluno.foto).toString('base64');
        fotoHtml = `<img src="data:image/jpeg;base64, ${base64}" width="80" style="border-radius: 15px;"/>`;

    }


    const html = `<!DOCTYPE html>
<html>
    <body>
        <h1 style="text-align: center;">Relatorio do Aluno</h1>

        <p style="text-align: center;">Foto: ${fotoHtml}</p>
        <p style="text-align: center;">Nome: ${aluno.nome}</p>
        <p style="text-align: center;">Escola: ${aluno.escola || '-'}</p>
        <p style="text-align: center;">Turma: ${aluno.turma || '-'}</p>
    </body>
</html>`;

    return htmlPdf.generatePdf({ content: html }, { format: 'A4' });
}


export async function gerarPdfTodos(alunos) {
    const linhas = alunos.map((a) => `
    <tr>
        <td>${a.nome}</td>
        <td>${a.escola || '-'}</td>
        <td>${a.turma || '-'}</td>
        <td>${a.foto || '-'}</td>
    </tr>
    `,
    )
        .join('');


    const html = `
<h1 style="text-align: center;">Relatorio de Alunos</h1>

<table border="1" cellspacing="0" cellspacing="8">
    <tr>
        <th>Nome</th>
        <th>Escola</th>
        <th>Turma</th>
        <th>Foto</th>
    </tr>
    ${linhas}
</table>

<p>Total: ${alunos.length}</p>
`;
    return htmlPdf.generatePdf({ content: html }, { format: 'A4' });
}
