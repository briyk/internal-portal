package ae.portal.shared.domain;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import org.junit.jupiter.api.Test;

class LocalizedTextTest {

  @Test
  void returnsTextForTheRequestedLanguage() {
    LocalizedText text = new LocalizedText("طلب إجازة", "Leave Request");

    assertThat(text.in(Language.AR)).isEqualTo("طلب إجازة");
    assertThat(text.in(Language.EN)).isEqualTo("Leave Request");
  }

  @Test
  void stripsSurroundingWhitespace() {
    LocalizedText text = new LocalizedText("  الخدمات ", " Services  ");

    assertThat(text.ar()).isEqualTo("الخدمات");
    assertThat(text.en()).isEqualTo("Services");
  }

  @Test
  void rejectsMissingArabic() {
    assertThatThrownBy(() -> new LocalizedText(" ", "Services"))
        .isInstanceOf(IllegalArgumentException.class)
        .hasMessageContaining("ar");
  }

  @Test
  void rejectsMissingEnglish() {
    assertThatThrownBy(() -> new LocalizedText("الخدمات", null))
        .isInstanceOf(IllegalArgumentException.class)
        .hasMessageContaining("en");
  }
}
