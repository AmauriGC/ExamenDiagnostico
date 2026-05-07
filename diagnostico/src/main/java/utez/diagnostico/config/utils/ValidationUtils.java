package utez.diagnostico.config.utils;

import java.util.regex.Pattern;

public class ValidationUtils {

    private ValidationUtils() {}

    public static final Pattern SOLO_LETRAS = Pattern.compile("^[a-zA-ZáéíóúÁÉÍÓÚñÑ\\s]+$");
    public static final Pattern TITULO_PATTERN = Pattern.compile("^[a-zA-ZáéíóúÁÉÍÓÚñÑ0-9\\s.,\\-_!?()]+$");
    public static final Pattern DESCRIPCION_PATTERN = Pattern.compile("^[\\w\\s.,;:áéíóúÁÉÍÓÚñÑ!?()\\-_\"']+$");

    public static boolean esTituloValido(String titulo) {
        return titulo != null && TITULO_PATTERN.matcher(titulo).matches();
    }

    public static boolean esDescripcionValida(String descripcion) {
        if (descripcion == null || descripcion.isBlank()) return true;
        return DESCRIPCION_PATTERN.matcher(descripcion).matches();
    }
}
