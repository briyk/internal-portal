package ae.portal.shared.domain;

public record LocalizedText(String ar, String en) {

  public LocalizedText {
    ar = requireText(ar, "ar");
    en = requireText(en, "en");
  }

  public String in(Language language) {
    return switch (language) {
      case AR -> ar;
      case EN -> en;
    };
  }

  private static String requireText(String value, String field) {
    if (value == null || value.isBlank()) {
      throw new IllegalArgumentException("Localized text is missing for: " + field);
    }
    return value.strip();
  }
}
