package ma.mundia;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/products")
@CrossOrigin("http://localhost:4200")
public class ProductRestController {
    public record Product(long id, String name, BigDecimal price, boolean selected) {}
    public record Creation(@NotBlank @Size(max=80) String name,
                           @NotNull @Positive @Digits(integer=8, fraction=2) BigDecimal price,
                           boolean selected) {}
    public record Selection(@NotNull Boolean selected) {}

    private final Map<Long, Product> products = new LinkedHashMap<>();
    private long nextId = 1;

    public ProductRestController() {
        create(new Creation("Ordinateur Portable", BigDecimal.valueOf(1300), true));
        create(new Creation("Imprimante Multifonction", BigDecimal.valueOf(300), false));
        create(new Creation("Smartphone 5G", BigDecimal.valueOf(800), true));
    }

    @GetMapping
    public synchronized List<Product> list() {
        return List.copyOf(products.values());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public synchronized Product create(@Valid @RequestBody Creation data) {
        var product = new Product(nextId++, data.name().strip(), data.price(), data.selected());
        products.put(product.id(), product);
        return product;
    }

    @PatchMapping("/{id}")
    public synchronized Product select(@PathVariable long id, @Valid @RequestBody Selection data) {
        var old = products.get(id);
        if (old == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        var product = new Product(id, old.name(), old.price(), data.selected());
        products.put(id, product);
        return product;
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public synchronized void delete(@PathVariable long id) {
        if (products.remove(id) == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND);
    }
}
