import { pdf } from "pdf-to-img";
import { writeFile } from "node:fs/promises";

const jobs = [
  {
    src: "C:/Users/muilias/OneDrive - Deloitte (O365D)/Documents/Resume_Nursyasya_Aina.pdf",
    out: "src/assets/example-nursyasya.png",
  },
  {
    src: "C:/Users/muilias/OneDrive - Deloitte (O365D)/Documents/Tuan Muhammad Farhan Bin Tuan Rashid Resume.pdf",
    out: "src/assets/example-farhan.png",
  },
  {
    src: "C:/Users/muilias/OneDrive - Deloitte (O365D)/Documents/CV-Harraz Amsyar Bin Khairul Amin.pdf",
    out: "src/assets/example-harraz.png",
  },
];

for (const job of jobs) {
  const document = await pdf(job.src, { scale: 2 });
  let page = 1;
  for await (const image of document) {
    if (page === 1) {
      await writeFile(job.out, image);
      console.log(`${job.out} written`);
    }
    page++;
  }
}
console.log("done");
