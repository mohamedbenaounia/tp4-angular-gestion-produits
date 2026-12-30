package ma.mundia;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class CatalogueTest {
    @Autowired MockMvc mvc;

    @Test void cycle() throws Exception {
        mvc.perform(get("/products")).andExpect(jsonPath("$.length()").value(3));
        mvc.perform(post("/products").contentType("application/json")
            .content("{\"name\":\" \",\"price\":-2}")).andExpect(status().isBadRequest());
        mvc.perform(post("/products").contentType("application/json")
            .content("{\"name\":\"Clavier\",\"price\":45.90}"))
            .andExpect(status().isCreated()).andExpect(jsonPath("$.id").value(4));
        mvc.perform(options("/products/4").header("Origin","http://localhost:4200")
            .header("Access-Control-Request-Method","PATCH"))
            .andExpect(header().string("Access-Control-Allow-Origin","http://localhost:4200"));
        mvc.perform(patch("/products/4").contentType("application/json").content("{\"selected\":true}"))
            .andExpect(jsonPath("$.selected").value(true));
        mvc.perform(delete("/products/4")).andExpect(status().isNoContent());
        mvc.perform(delete("/products/4")).andExpect(status().isNotFound());
    }
}
