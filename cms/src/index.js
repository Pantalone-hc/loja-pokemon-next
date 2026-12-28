const cartasIniciais = require("../data/cartas.json")

async function liberarLeituraPublica(strapi) {
  const rolePublica = await strapi.db
    .query("plugin::users-permissions.role")
    .findOne({ where: { type: "public" } })

  if (!rolePublica) return

  for (const action of ["api::carta.carta.find", "api::carta.carta.findOne"]) {
    const jaExiste = await strapi.db
      .query("plugin::users-permissions.permission")
      .findOne({ where: { action, role: rolePublica.id } })

    if (!jaExiste) {
      await strapi.db
        .query("plugin::users-permissions.permission")
        .create({ data: { action, role: rolePublica.id } })
    }
  }
}

async function popularCartas(strapi) {
  const total = await strapi.documents("api::carta.carta").count()
  if (total > 0) return

  for (const carta of cartasIniciais) {
    await strapi.documents("api::carta.carta").create({ data: carta })
  }
  strapi.log.info(`${cartasIniciais.length} cartas cadastradas no CMS`)
}

module.exports = {
  register() {},

  async bootstrap({ strapi }) {
    await liberarLeituraPublica(strapi)
    await popularCartas(strapi)
  },
}
