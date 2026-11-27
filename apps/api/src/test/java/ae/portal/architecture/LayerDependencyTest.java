package ae.portal.architecture;

import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;

import com.tngtech.archunit.core.importer.ImportOption;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.junit.ArchTest;
import com.tngtech.archunit.lang.ArchRule;

@AnalyzeClasses(packages = "ae.portal", importOptions = ImportOption.DoNotIncludeTests.class)
class LayerDependencyTest {

  private static final String[] FRAMEWORK_PACKAGES = {
    "org.springframework..", "jakarta.persistence..", "jakarta.servlet..", "org.hibernate.."
  };

  @ArchTest
  static final ArchRule domainIsFrameworkFree =
      noClasses()
          .that()
          .resideInAPackage("..domain..")
          .should()
          .dependOnClassesThat()
          .resideInAnyPackage(FRAMEWORK_PACKAGES)
          .allowEmptyShould(true);

  @ArchTest
  static final ArchRule applicationIsFrameworkFree =
      noClasses()
          .that()
          .resideInAPackage("..application..")
          .should()
          .dependOnClassesThat()
          .resideInAnyPackage(FRAMEWORK_PACKAGES)
          .allowEmptyShould(true);

  @ArchTest
  static final ArchRule domainDependsOnNoOuterLayer =
      noClasses()
          .that()
          .resideInAPackage("..domain..")
          .should()
          .dependOnClassesThat()
          .resideInAnyPackage("..application..", "..infrastructure..", "..web..")
          .allowEmptyShould(true);

  @ArchTest
  static final ArchRule applicationDependsOnNoOuterLayer =
      noClasses()
          .that()
          .resideInAPackage("..application..")
          .should()
          .dependOnClassesThat()
          .resideInAnyPackage("..infrastructure..", "..web..")
          .allowEmptyShould(true);

  @ArchTest
  static final ArchRule infrastructureDoesNotDependOnWeb =
      noClasses()
          .that()
          .resideInAPackage("..infrastructure..")
          .should()
          .dependOnClassesThat()
          .resideInAPackage("..web..")
          .allowEmptyShould(true);
}
