package ae.portal.shared.domain;

import java.util.Objects;
import java.util.UUID;

public record OrganizationId(UUID value) {

  public OrganizationId {
    Objects.requireNonNull(value, "value");
  }

  public static OrganizationId generate() {
    return new OrganizationId(UUID.randomUUID());
  }
}
