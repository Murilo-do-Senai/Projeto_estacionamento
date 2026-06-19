const express = require("express");
const router = express.Router();

const { cadastrar, listar, listarId, atualizar, deletar } = require('../controller/usuarioController.js');

router.post('/usuario', cadastrar);
router.get('/usuario', listar);
router.get('/usuario', listarId);
router.put('/usuario', atualizar);
router.delete('/usuario', deletar);
