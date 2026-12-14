import { randomUUID } from "node:crypto";

const videos = [
  {
    id: "1",
    title: "Demo video",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets.",
  },
  {
    id: "2",
    title: "Demo video 2",
    description:
      "It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  },
  {
    id: "3",
    title: "Demo video 3",
    description:
      "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
  },
];

export async function findAll() {
  return videos;
}

export async function findById(id) {
  return videos.find((v) => v.id === id);
}

export async function create({ title, description }) {
  const video = { id: randomUUID(), title, description };
  videos.push(video);
  return video;
}

export async function remove(id) {
  const videoIndex = videos.findIndex((v) => v.id === id);
  if (videoIndex !== -1) {
    videos.splice(videoIndex, 1);
    return true;
  }
  return false;
}

export async function update(id, changes) {
  const video = videos.find((i) => i.id === id);
  if (!video) return undefined;
  Object.assign(video, changes);
  return video;
}
