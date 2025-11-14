module.exports = {
  getOne: (cep) => fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`).then(res => res.json()),
  getAll: () => Promise.reject(new Error('Not implemented')),
}
