import MediaCard from "./card.js";
import { Grid } from "@mui/material";
import edenvilleCover from "../assets/book-covers/edenville.jpg";
import misterLullabyCover from "../assets/book-covers/mister-lullaby.jpg";
import theyLurkCover from "../assets/book-covers/they-lurk.jpg";

// Replace obsolete poster URLs so future updates to the catalog can take precedence.
const replacementCovers = new Map([
  ["https://covers.openlibrary.org/b/isbn/9780063252264-L.jpg", edenvilleCover],
  ["https://prodimage.images-bn.com/pimages/9781639108022_p0_v1_s600x595.jpg", misterLullabyCover],
  ["https://horrorcultfilms.b-cdn.net/wp-content/uploads/2023/08/they-lurk.jpg", theyLurkCover],
]);

const BookGrid = ({ books }) => {
  return (
    <Grid container spacing={2}>
      {books.map((book) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={book._id}>
          <MediaCard {...book} image={replacementCovers.get(book.poster) ?? book.poster} />
        </Grid>
      ))}
    </Grid>
  );
};

export default BookGrid;
