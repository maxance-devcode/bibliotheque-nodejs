import prisma from "../utils/prisma";

async function main() {
  await prisma.emprunt.deleteMany();
  await prisma.livre.deleteMany();

  await prisma.livre.createMany({
    data: [
      { titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry", annee: 1943, disponible: true },
      { titre: "1984", auteur: "George Orwell", annee: 1949, disponible: true },
      { titre: "L'Étranger", auteur: "Albert Camus", annee: 1942, disponible: false },
      { titre: "Harry Potter", auteur: "J.K. Rowling", annee: 1997, disponible: true },
      { titre: "Les Misérables", auteur: "Victor Hugo", annee: 1862, disponible: false }
    ]
  });

  console.log("Tous les livres :");
  console.log(await prisma.livre.findMany());

  console.log("Livres disponibles :");
  console.log(await prisma.livre.findMany({
    where: { disponible: true }
  }));

  console.log("Livre avec id 1 :");
  console.log(await prisma.livre.findUnique({
    where: { id: 1 }
  }));

  console.log("Modifier le livre id 1 :");
  console.log(await prisma.livre.update({
    where: { id: 1 },
    data: { disponible: false }
  }));

  console.log("Supprimer les livres avant 1900 :");
  console.log(await prisma.livre.deleteMany({
    where: { annee: { lt: 1900 } }
  }));
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
