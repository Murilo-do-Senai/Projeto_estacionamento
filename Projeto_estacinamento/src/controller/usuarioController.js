const prisma = require("../data/prismaData.js");

const cadastrar = async (req, res) => {
    const data = req.body;

    const item = await prisma.usuario.create({
        data
    });
    res.status(201).json(item).end();
};

const listar = async (req, res) => {
    const item = await prisma.usuario.findMany({});

    res.status(201).json(item).end();
};

const listarId = async (req, res) => {
    const id = Number(req.params.id);
    const item = await prisma.usuario.findUnique({
        where: { id }
    });

    res.status(201).json(item).end();
};

const deletar = async (req, res) => {
    const id = Number(req.params.id);

    const item = await prisma.usuario.delete({
        where: { id }
    });

    res.status(201).json({ msg: "Excluido com sucesso" }).end();
};

const atualizar = async (req, res) => {
    const data = req.body;
    const id = Number(req.params.id);

    const item = await prisma.usuario.update({
        where: { id },
        data
    });
    res.status(201).json(item).end();
};

module.exports = { 
    cadastrar, 
    listar, 
    listarId, 
    atualizar, 
    deletar }